import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/k/kltw1dbti.css';
import '../../css/k/kv0-jmbme.css';
import '../../css/x/xcjy6qbvj.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="kltw1dbti"/><path class="kv0-jmbme"/><path class="xcjy6qbvj"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:archive"} {...others} />);
}

export default Component;
