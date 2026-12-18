import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/p/p9ao4s9lw.css';
import '../../css/y/ys0nf-xun.css';
import '../../css/s/s86saacbw.css';
import '../../css/o/okhqljbjd.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="p9ao4s9lw"/><line x1="3.25" x2="5.75" y1="20" y2="20"/><line x1="18.25" x2="20.75" y1="20" y2="20"/><line x1="8" x2="8" y1="4" y2="6.5"/><line x1="12" x2="12" y1="4" y2="6.5"/><line x1="16" x2="16" y1="4" y2="6.5"/><path class="ys0nf-xun"/><path class="s86saacbw"/><path class="okhqljbjd"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:clothing-rack"} {...others} />);
}

export default Component;
