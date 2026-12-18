import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/m/m85aayaew.css';
import '../../css/m/mth_jkjsy.css';
import '../../css/n/n00y0ubog.css';
import '../../css/i/iiyyxde2g.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="m85aayaew"/><path class="mth_jkjsy"/><path class="n00y0ubog"/><path class="iiyyxde2g"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:document-2"} {...others} />);
}

export default Component;
