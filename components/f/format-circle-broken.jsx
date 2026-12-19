import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/j/jkv0ge05j.css';
import '../../css/h/hh-rxrbpt.css';
import '../../css/q/qcxfxcbnl.css';
import '../../css/j/jwwg0ebwi.css';
import '../../css/m/mpxa_552v.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="jkv0ge05j"/><path class="hh-rxrbpt"/><path class="qcxfxcbnl"/><path class="jwwg0ebwi"/><path class="mpxa_552v"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:format-circle-broken"} {...others} />);
}

export default Component;
