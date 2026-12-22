import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/x/xn5eo9bqs.css';
import '../../css/o/oangjvbox.css';
import '../../css/e/e67e4sbwh.css';
import '../../css/b/bs1r37dmp.css';
import '../../css/g/gdss81bou.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="xn5eo9bqs"><path class="oangjvbox"/><path class="e67e4sbwh"/><path class="bs1r37dmp"/><path class="gdss81bou"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"matita:battery-medium"} {...others} />);
}

export default Component;
