import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/o/o73zni5xg.css';
import '../../css/j/jle-35tdx.css';
import '../../css/a/a5jl5dm8k.css';
import '../../css/s/su41rpb-s.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="o73zni5xg"/><path class="jle-35tdx"/><path class="a5jl5dm8k"/><path class="su41rpb-s"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:contact-book"} {...others} />);
}

export default Component;
