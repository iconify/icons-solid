import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/u/uv0u7hb1k.css';
import '../../css/v/vsj1g5brd.css';
import '../../css/z/z0w9sybvh.css';
import '../../css/y/ye7yy_whj.css';
import '../../css/a/atq4wsoea.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="uv0u7hb1k"/><path class="vsj1g5brd"/><path class="z0w9sybvh"/><path class="ye7yy_whj"/><path class="atq4wsoea"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:share-2"} {...others} />);
}

export default Component;
