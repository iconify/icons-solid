import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/j/jplau3bji.css';
import '../../css/w/wb2c66bvy.css';
import '../../css/o/owq2qzb4r.css';
import '../../css/r/r--_nkbjg.css';
import '../../css/l/l0_l3zgig.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="jplau3bji"/><path clip-rule="evenodd" class="wb2c66bvy"/><path class="owq2qzb4r"/><path class="r--_nkbjg"/><path class="l0_l3zgig"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"pikaicons:lock-close-duo-stroke"} {...others} />);
}

export default Component;
