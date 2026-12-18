import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/g/gjywe6bpc.css';
import '../../css/v/vbe6mv74m.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="gjywe6bpc"/><path class="vbe6mv74m"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"pikaicons:layer-one-contrast"} {...others} />);
}

export default Component;
