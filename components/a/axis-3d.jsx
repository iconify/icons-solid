import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/w/wmxk6djca.css';
import '../../css/x/xj3zrsb3d.css';
import '../../css/u/u20-qcc1r.css';
import '../../css/n/n7ctjcc7g.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="wmxk6djca"/><path class="xj3zrsb3d"/><path class="u20-qcc1r"/><path class="n7ctjcc7g"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:axis-3d"} {...others} />);
}

export default Component;
