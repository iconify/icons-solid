import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/p/pgeydubka.css';
import '../../css/l/l4oluab7i.css';
import '../../css/f/f-kh2wbyu.css';
import '../../css/k/ks4myabjd.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="pgeydubka"/><path class="l4oluab7i"/><path class="f-kh2wbyu"/><path class="ks4myabjd"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:castle"} {...others} />);
}

export default Component;
