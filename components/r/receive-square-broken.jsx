import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/u/uwx98z57t.css';
import '../../css/e/e6r2ovt3w.css';
import '../../css/x/xzu1g7j1m.css';
import '../../css/p/pjw5klbkg.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="uwx98z57t"/><path class="e6r2ovt3w"/><path class="xzu1g7j1m"/><path class="pjw5klbkg"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:receive-square-broken"} {...others} />);
}

export default Component;
