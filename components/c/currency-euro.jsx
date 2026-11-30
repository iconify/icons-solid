import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/c/c1b9acb6d.css';
import '../../css/a/a0nlfrxva.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="c1b9acb6d"/><path class="a0nlfrxva"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:currency-euro"} {...others} />);
}

export default Component;
