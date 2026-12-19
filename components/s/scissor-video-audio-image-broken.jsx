import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/z/zicdxebcx.css';
import '../../css/n/naalzxt1x.css';
import '../../css/l/l3iihjbwy.css';
import '../../css/i/i5r-fq3ly.css';
import '../../css/l/lq8qyrn1t.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="zicdxebcx"/><path class="naalzxt1x"/><path class="l3iihjbwy"/><path class="i5r-fq3ly"/><path class="lq8qyrn1t"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:scissor-video-audio-image-broken"} {...others} />);
}

export default Component;
