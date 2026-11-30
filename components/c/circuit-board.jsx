import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/l/le9zw4rhs.css';
import '../../css/o/o-u5dubtc.css';
import '../../css/w/wtrdaebmb.css';
import '../../css/t/tocdsrivu.css';
import '../../css/c/cf1lf7bwl.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><path class="le9zw4rhs"/><path class="o-u5dubtc"/><path class="wtrdaebmb"/><path class="tocdsrivu"/><path class="cf1lf7bwl"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:circuit-board"} {...others} />);
}

export default Component;
