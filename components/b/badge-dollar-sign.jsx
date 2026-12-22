import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/x/xn5eo9bqs.css';
import '../../css/v/vhoh_4b9d.css';
import '../../css/s/svvey2bfk.css';
import '../../css/n/n4_zmbc0l.css';
import '../../css/i/igkgbthqw.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="xn5eo9bqs"><path class="vhoh_4b9d"/><path class="svvey2bfk"/><path class="n4_zmbc0l"/><path class="igkgbthqw"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"matita:badge-dollar-sign"} {...others} />);
}

export default Component;
