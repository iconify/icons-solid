import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/u/u6wjvu99a.css';
import '../../css/w/whl4dtb6n.css';
import '../../css/d/d1e0zi2-e.css';
import '../../css/q/qfa68ypzz.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="u6wjvu99a"/><path class="whl4dtb6n"/><path class="d1e0zi2-e"/><path class="qfa68ypzz"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:credit-card-check"} {...others} />);
}

export default Component;
