import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/e/e-2-i017w.css';
import '../../css/g/go_2147iz.css';
import '../../css/t/tqx6waccs.css';
import '../../css/u/unw9rnyok.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><circle class="e-2-i017w"/><path class="go_2147iz"/><circle class="tqx6waccs"/><path class="unw9rnyok"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:orbit"} {...others} />);
}

export default Component;
