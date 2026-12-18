import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/f/f311fmboe.css';
import '../../css/e/ercdjbc-m.css';
import '../../css/u/upy2okwbc.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="f311fmboe"/><path class="ercdjbc-m"/><path class="upy2okwbc"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:bed"} {...others} />);
}

export default Component;
