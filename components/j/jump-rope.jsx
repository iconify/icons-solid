import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/d/dz_n6ykjw.css';
import '../../css/w/wjfk7ravc.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="dz_n6ykjw"/><path class="wjfk7ravc"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:jump-rope"} {...others} />);
}

export default Component;
