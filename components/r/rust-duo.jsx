import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/t/tjbfzi-bc.css';
import '../../css/d/dt0cm9dhy.css';
import '../../css/n/nnqf65blg.css';
import '../../css/i/ijvubw0vs.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="secondary tjbfzi-bc"/><g class="dt0cm9dhy primary"><path class="nnqf65blg"/><path class="ijvubw0vs"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"iconaut:rust-duo"} {...others} />);
}

export default Component;
