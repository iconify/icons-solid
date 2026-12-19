import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/z/zryohropp.css';
import '../../css/d/dqld2objo.css';
import '../../css/h/hm1z1lghw.css';
import '../../css/c/c9is6gbwr.css';
import '../../css/l/l6msipbrf.css';
import '../../css/u/ubi3libzr.css';
import '../../css/s/s2nz_mbfd.css';
import '../../css/j/jh1ktvwoo.css';
import '../../css/m/mgxy1qbws.css';
import '../../css/t/tm6nytbra.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="zryohropp"/><path class="dqld2objo"/><path class="hm1z1lghw"/><path class="c9is6gbwr"/><path class="l6msipbrf"/><path class="ubi3libzr"/><path class="s2nz_mbfd"/><path class="jh1ktvwoo"/><path class="mgxy1qbws"/><path class="tm6nytbra"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:video-vertical-broken"} {...others} />);
}

export default Component;
