import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/k/krr7u7bqq.css';
import '../../css/r/r0xn6hb-z.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><circle class="krr7u7bqq"/><circle class="r0xn6hb-z"/><line x1="6.5" x2="17.5" y1="15.5" y2="15.5"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:voicemail"} {...others} />);
}

export default Component;
