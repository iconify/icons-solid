import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/v/vmofqhb4z.css';
import '../../css/g/gk2qksbkm.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="vmofqhb4z"/><path class="gk2qksbkm"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"pikaicons:car-front-view-duo-stroke"} {...others} />);
}

export default Component;
