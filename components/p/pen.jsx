import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/k/kjw6zibkz.css';
import '../../css/h/hee7s1d-o.css';
import '../../css/d/d97m5xaqr.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="kjw6zibkz"/><path class="hee7s1d-o"/><path class="d97m5xaqr"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:pen"} {...others} />);
}

export default Component;
