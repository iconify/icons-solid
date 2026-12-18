import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/r/rgp6xebrc.css';
import '../../css/y/y0vclzc5j.css';
import '../../css/n/n6giloudl.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="rgp6xebrc"/><path class="y0vclzc5j"/><path class="n6giloudl"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:archive"} {...others} />);
}

export default Component;
