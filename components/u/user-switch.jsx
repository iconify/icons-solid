import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/y/y-aluxb2e.css';
import '../../css/e/e1-zr6bnf.css';
import '../../css/x/xh8wdac7u.css';
import '../../css/i/ijzdswdkl.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><circle class="y-aluxb2e"/><path class="e1-zr6bnf"/><line x1="15.5" x2="21" y1="7" y2="7"/><path class="xh8wdac7u"/><line x1="21" x2="15.5" y1="14" y2="14"/><path class="ijzdswdkl"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:user-switch"} {...others} />);
}

export default Component;
