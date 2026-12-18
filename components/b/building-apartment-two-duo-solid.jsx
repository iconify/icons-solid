import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/r/rsexsk2ez.css';
import '../../css/g/gr-mi6btv.css';

const viewBox = {"width":24,"height":24};
const content = `<path clip-rule="evenodd" class="rsexsk2ez"/><path clip-rule="evenodd" class="gr-mi6btv"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"pikaicons:building-apartment-two-duo-solid"} {...others} />);
}

export default Component;
