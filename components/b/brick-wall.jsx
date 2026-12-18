import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/g/gbtvobb7b.css';
import '../../css/i/is6_vcctw.css';
import '../../css/n/n9h5_9byn.css';
import '../../css/k/kagz1gbij.css';
import '../../css/d/dvt7o1bcw.css';
import '../../css/v/vpvqwixzg.css';
import '../../css/b/b3la0o58o.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="gbtvobb7b"/><path class="is6_vcctw"/><path class="n9h5_9byn"/><path class="kagz1gbij"/><path class="dvt7o1bcw"/><path class="vpvqwixzg"/><path class="b3la0o58o"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:brick-wall"} {...others} />);
}

export default Component;
