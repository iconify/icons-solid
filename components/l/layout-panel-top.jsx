import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/h/htjunliwb.css';
import '../../css/k/ko5lnhbzh.css';
import '../../css/j/jm_h0ybud.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="htjunliwb"/><path class="ko5lnhbzh"/><path class="jm_h0ybud"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:layout-panel-top"} {...others} />);
}

export default Component;
