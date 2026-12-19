import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/u/uuu84xdip.css';
import '../../css/n/nq91i7bzs.css';
import '../../css/k/k1wp6vbnp.css';
import '../../css/y/ydywykwcf.css';
import '../../css/d/dgx8jqbqx.css';
import '../../css/b/bupgwibqh.css';
import '../../css/y/yq0-pmbgy.css';
import '../../css/a/a-02erbua.css';
import '../../css/g/ghas9qadp.css';
import '../../css/s/srmdw2vfw.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="uuu84xdip"/><path class="nq91i7bzs"/><path class="k1wp6vbnp"/><path class="ydywykwcf"/><path class="dgx8jqbqx"/><path class="bupgwibqh"/><path class="yq0-pmbgy"/><path class="a-02erbua"/><path class="ghas9qadp"/><path class="srmdw2vfw"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:translate-broken"} {...others} />);
}

export default Component;
