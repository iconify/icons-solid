import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/a/a7joytavx.css';
import '../../css/h/heybjfbms.css';
import '../../css/z/za2wbbz4v.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="a7joytavx"/><circle class="heybjfbms"/><circle class="za2wbbz4v"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"lucide:persons-holding-hands"} {...others} />);
}

export default Component;
