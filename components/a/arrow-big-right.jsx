import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/x/xcz-lcbpj.css';
import '../../css/b/bnq3qjvoo.css';
import '../../css/k/k84plrb9t.css';
import '../../css/a/ad0-h2qfj.css';
import '../../css/e/eguhx1b9p.css';
import '../../css/m/mxz48ebii.css';
import '../../css/p/pg-jh8bxh.css';
import '../../css/u/u1mf6d5gl.css';
import '../../css/a/av5acbb_q.css';
import '../../css/y/yuiipebts.css';
import '../../css/p/p4i38ib8a.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><path class="wm-shadow xcz-lcbpj"/><path class="bnq3qjvoo"/><path class="k84plrb9t"/><path class="ad0-h2qfj"/><path class="eguhx1b9p"/><path class="mxz48ebii"/><path class="pg-jh8bxh"/><path class="u1mf6d5gl"/><path class="av5acbb_q"/><path class="wm-shine yuiipebts"/><path class="p4i38ib8a wm-shine"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-luxe:arrow-big-right"} {...others} />);
}

export default Component;
