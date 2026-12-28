import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/h/htqzcmj0m.css';
import '../../css/a/azmsyo66d.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="htqzcmj0m"/><path class="azmsyo66d"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"vadivam:square-arrow-left-exit"} {...others} />);
}

export default Component;
