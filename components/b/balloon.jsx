import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/y/yblaxl98y.css';
import '../../css/t/tmqg3ibfq.css';
import '../../css/q/qijcs-byb.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><path class="yblaxl98y"/><path class="tmqg3ibfq"/><path class="qijcs-byb"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:balloon"} {...others} />);
}

export default Component;
