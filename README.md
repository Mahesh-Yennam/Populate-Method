# Populate()

populate() is a method provided by Mongoose.
populate() is used to replace referenced ObjectIds with actual documents from another collection.

Tech: Node.js, express, mongoose, ejs

## Basic

Post.find()
  .populate('author') // Gives all fields


Post.find()
  .populate('author', 'username email') // only these fields


Post.find()
  .populate('author', '-password -__v'); // excluding these fields

## Populate Multiple Fields

Message.find()
  .populate('sender', 'username')
  .populate('receiver', 'username'); 

## Nested Populate (Populate inside Populate)

Post.findById(postId)
  .populate({
    path: 'comments',
    populate: {
      path: 'user',
      select: 'username'
    }
  });

## Populate with Conditions (Match)

Post.find()
  .populate({
    path: 'author',
    match: { isActive: true },
    select: 'username'
  });

⚠️ If condition fails → populated field becomes null

## Populate with Limit & Sort

User.findById(userId)
  .populate({
    path: 'posts',
    options: { sort: { createdAt: -1 }, limit: 5 }
  });


## When NOT to use populate()

❌ Very large datasets
❌ High-performance critical APIs
❌ Deep nested populates (slow)

👉 Use Aggregation ($lookup) instead in those cases.

## Populate vs $lookup

| populate()          | $lookup                |
| ------------------- | ---------------------- |
| Easy                | Complex                |
| Mongoose-level      | MongoDB-level          |
| Multiple queries    | Single pipeline        |
| Slower for big data | Faster for large joins |
