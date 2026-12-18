import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/p/pds0xubfw.css';
import '../../css/m/m-r802bee.css';
import '../../css/c/c6h3u_b7o.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="pds0xubfw"/><path class="m-r802bee"/><path class="c6h3u_b7o"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"pikaicons:medical-thermometer-duo-stroke"} {...others} />);
}

export default Component;
