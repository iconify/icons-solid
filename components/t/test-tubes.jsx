import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/i/iazt-4v3q.css';
import '../../css/u/u8xjvm2mc.css';
import '../../css/c/c39760azn.css';
import '../../css/q/q86aqbgpf.css';
import '../../css/h/hnf_vhgzr.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="iazt-4v3q"/><path class="u8xjvm2mc"/><path class="c39760azn"/><path class="q86aqbgpf"/><path class="hnf_vhgzr"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:test-tubes"} {...others} />);
}

export default Component;
