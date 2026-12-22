import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/x/xn5eo9bqs.css';
import '../../css/c/ch3g20bbn.css';
import '../../css/u/u7hiicc5d.css';
import '../../css/q/qzmh4pbso.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="xn5eo9bqs"><path class="ch3g20bbn"/><path class="u7hiicc5d"/><path class="qzmh4pbso"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"matita:search-slash"} {...others} />);
}

export default Component;
