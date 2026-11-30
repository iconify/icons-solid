import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/n/nhd5i2k3g.css';
import '../../css/x/xrzp8y51t.css';
import '../../css/z/z18evqbsk.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="nhd5i2k3g"/><path class="xrzp8y51t"/><path class="z18evqbsk"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:lungs"} {...others} />);
}

export default Component;
