import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/s/sbrb3mb7e.css';
import '../../css/d/drfrn3cgd.css';
import '../../css/f/fdvdg68rv.css';
import '../../css/g/gpdgphb0r.css';
import '../../css/l/l9wiy9b7d.css';
import '../../css/z/zwhn101zh.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="sbrb3mb7e"/><path class="drfrn3cgd"/><path class="fdvdg68rv"/><path class="gpdgphb0r"/><path class="l9wiy9b7d"/><path class="zwhn101zh"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:languages-ai"} {...others} />);
}

export default Component;
