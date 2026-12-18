import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/d7c-z6_6e.css';
import '../../css/e/eivnb-q9n.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="d7c-z6_6e"/><path class="eivnb-q9n"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"pikaicons:phone-duo-solid"} {...others} />);
}

export default Component;
