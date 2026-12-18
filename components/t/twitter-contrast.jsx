import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hnyrtt1wy.css';
import '../../css/d/dbxxbsyiw.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="hnyrtt1wy"/><path class="dbxxbsyiw"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"pikaicons:twitter-contrast"} {...others} />);
}

export default Component;
