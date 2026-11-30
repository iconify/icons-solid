import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/x/x6n1ez30c.css';
import '../../css/n/nni2hbnkt.css';
import '../../css/h/hbeb1tmre.css';
import '../../css/o/om3yp8_ls.css';
import '../../css/j/jkev-h2at.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="x6n1ez30c"/><path class="nni2hbnkt"/><path class="hbeb1tmre"/><path class="om3yp8_ls"/><path class="jkev-h2at"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:air-conditioner"} {...others} />);
}

export default Component;
