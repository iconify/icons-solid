import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/o/obwn3zl3a.css';
import '../../css/q/q3xz_-b9i.css';
import '../../css/j/jerj-8z2b.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="obwn3zl3a"/><circle class="q3xz_-b9i"/><path class="jerj-8z2b"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:meat"} {...others} />);
}

export default Component;
