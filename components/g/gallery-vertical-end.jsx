import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/d/dx93_50hj.css';
import '../../css/l/lp076tb3c.css';
import '../../css/o/ogu-mxbft.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="dx93_50hj"/><path class="lp076tb3c"/><path class="ogu-mxbft"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:gallery-vertical-end"} {...others} />);
}

export default Component;
