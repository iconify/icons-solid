import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/a/a_uk5mkjv.css';
import '../../css/a/ag_bj6bff.css';
import '../../css/o/ogx057blh.css';
import '../../css/q/q69o90boo.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="a_uk5mkjv"/><path class="ag_bj6bff"/><path class="ogx057blh"/><path class="q69o90boo"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:git-conflict"} {...others} />);
}

export default Component;
