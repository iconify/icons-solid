import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/g/grbhczgrv.css';
import '../../css/b/bv-oseb1f.css';
import '../../css/i/ijijy6s-t.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="grbhczgrv"/><path class="bv-oseb1f"/><path class="ijijy6s-t"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:test-tube"} {...others} />);
}

export default Component;
