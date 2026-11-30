import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/h/hh8d00bdi.css';
import '../../css/j/j3rrosbmd.css';
import '../../css/a/a9s4pbjin.css';
import '../../css/z/zcjqbubct.css';
import '../../css/s/shn031byz.css';
import '../../css/u/uefnnvvgl.css';
import '../../css/r/rwc2-0bhp.css';
import '../../css/x/xsbrc4i4b.css';
import '../../css/j/j1kj_8bql.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><path class="hh8d00bdi"/><path class="j3rrosbmd"/><path class="a9s4pbjin"/><path class="zcjqbubct"/><path class="shn031byz"/><path class="uefnnvvgl"/><path class="rwc2-0bhp"/><path class="xsbrc4i4b"/><path class="j1kj_8bql"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:sun-medium"} {...others} />);
}

export default Component;
