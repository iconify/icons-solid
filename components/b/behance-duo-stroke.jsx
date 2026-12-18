import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/i/i2tzyprvm.css';
import '../../css/m/me9c2sbdo.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="i2tzyprvm"/><path class="me9c2sbdo"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"pikaicons:behance-duo-stroke"} {...others} />);
}

export default Component;
