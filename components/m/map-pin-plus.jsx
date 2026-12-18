import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/g/gixv8g6dx.css';
import '../../css/a/atr8hqb_v.css';
import '../../css/y/yrxuhgb1c.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="gixv8g6dx"/><path class="atr8hqb_v"/><path class="yrxuhgb1c"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:map-pin-plus"} {...others} />);
}

export default Component;
