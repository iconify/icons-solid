import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/q/qxjlaobre.css';
import '../../css/u/uh-gvbc_f.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="qxjlaobre"/><path class="uh-gvbc_f"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"vadivam:circle-check-big"} {...others} />);
}

export default Component;
