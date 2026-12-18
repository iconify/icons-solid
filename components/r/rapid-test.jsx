import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/n/n7p84ob5d.css';
import '../../css/o/o1-_w_50u.css';
import '../../css/z/zeg2-7bzq.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><rect class="n7p84ob5d"/><rect class="o1-_w_50u"/><line x1="9.75" x2="14.25" y1="8.25" y2="8.25"/><line x1="9.75" x2="14.25" y1="11.25" y2="11.25"/><circle class="zeg2-7bzq"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:rapid-test"} {...others} />);
}

export default Component;
