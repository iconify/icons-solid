import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/a/aprocdq5f.css';
import '../../css/o/ozbl8eboz.css';
import '../../css/c/cgiev783w.css';
import '../../css/o/om3yp8_ls.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="aprocdq5f"/><path class="ozbl8eboz"/><path class="cgiev783w"/><path class="om3yp8_ls"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:road"} {...others} />);
}

export default Component;
