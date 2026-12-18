import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/a/aa4ji4b6m.css';
import '../../css/u/u6c_otb7t.css';
import '../../css/g/g_d7h49ki.css';
import '../../css/z/zlql9ccie.css';
import '../../css/k/k5cuun4bu.css';
import '../../css/p/p5z3uzbsd.css';
import '../../css/j/jhnpkib0u.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="aa4ji4b6m"/><rect class="u6c_otb7t"/><circle class="g_d7h49ki"/><circle class="zlql9ccie"/><circle class="k5cuun4bu"/><circle class="p5z3uzbsd"/><circle class="jhnpkib0u"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:thimble"} {...others} />);
}

export default Component;
