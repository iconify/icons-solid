import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/c/c6azr1hrp.css';
import '../../css/a/a-q245b5i.css';
import '../../css/o/orpepqb6l.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="c6azr1hrp"/><path class="a-q245b5i"/><path class="orpepqb6l"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:flask"} {...others} />);
}

export default Component;
