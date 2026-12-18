import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/w/wkusl-8rj.css';
import '../../css/w/wrkgtbs0p.css';
import '../../css/e/ey2vg3b5l.css';
import '../../css/w/wp71vrb0k.css';
import '../../css/q/q8qxgjb3n.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="wkusl-8rj"/><rect class="wrkgtbs0p"/><path class="ey2vg3b5l"/><circle class="wp71vrb0k"/><path class="q8qxgjb3n"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:incubator"} {...others} />);
}

export default Component;
