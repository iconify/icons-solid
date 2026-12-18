import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/g/gl6b7ebnm.css';
import '../../css/h/h1xdju01l.css';
import '../../css/n/n6ycv51ob.css';
import '../../css/s/s1th9gizo.css';
import '../../css/q/q4s0vlbaa.css';
import '../../css/v/vwi0ien5c.css';
import '../../css/n/n08unibrf.css';
import '../../css/a/a8fv05kkj.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><rect class="gl6b7ebnm"/><circle class="h1xdju01l"/><circle class="n6ycv51ob"/><circle class="s1th9gizo"/><circle class="q4s0vlbaa"/><circle class="vwi0ien5c"/><circle class="n08unibrf"/><line x1="3.25" x2="11.5" y1="19.5" y2="19.5"/><path class="a8fv05kkj"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:paint-set"} {...others} />);
}

export default Component;
