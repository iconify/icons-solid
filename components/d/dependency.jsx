import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/i/igx2f9bud.css';
import '../../css/q/q6ipdjboy.css';
import '../../css/s/s1mu4vbew.css';
import '../../css/m/mprie4b2v.css';
import '../../css/b/brvvcwb4s.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="igx2f9bud"/><path class="q6ipdjboy"/><line x1="7" x2="7" y1="7.5" y2="11.5"/><path class="s1mu4vbew"/><path class="mprie4b2v"/><line x1="17" x2="17" y1="16.5" y2="20.5"/><path class="brvvcwb4s"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:dependency"} {...others} />);
}

export default Component;
