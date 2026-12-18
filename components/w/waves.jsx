import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/c/ca_imwb0o.css';
import '../../css/g/gmree8qqv.css';
import '../../css/v/v9fjkg1lj.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="ca_imwb0o"/><path class="gmree8qqv"/><path class="v9fjkg1lj"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:waves"} {...others} />);
}

export default Component;
