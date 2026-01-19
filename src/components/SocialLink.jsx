

const SocialLink = ({itemClass, href, icon}) => {
  return (
    <li className="">
        <a href={href} target='_blank' className={itemClass}>
            <i className={icon}></i>
        </a>
    </li>
  )
}

export default SocialLink